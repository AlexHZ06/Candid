package com.nea.candid.api.controllers;

import com.nea.candid.data.dataObjects.SlotRequestObject;
import com.nea.candid.data.dbEnties.BookingSlotsTableEntity;
import com.nea.candid.data.dbEnties.SchedulesTableEntity;
import com.nea.candid.services.BookingService;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.coyote.Response;
import org.springframework.web.bind.annotation.*;
import com.nea.candid.data.dto.ResponseBody;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/booking")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping("/client/getuserbooking")
    public ResponseBody getUserBooking(@RequestBody Map<String, Long> requestBody) {

        return bookingService.getUserBookings(requestBody.get("userId"));

    }

    @PostMapping("/requestcancel")
    public ResponseBody requestCancel(@RequestBody Map<String, Long> body, HttpServletRequest request){

        String user = request.getAttribute("role").toString().toLowerCase();
        return bookingService.requestCancelation(body.get("userId"), user);

    }

    @PostMapping("/acceptcancel")
    public ResponseBody acceptCancel(@RequestBody Map<String, Long> body, HttpServletRequest request){

        String user = request.getAttribute("role").toString().toLowerCase();
        return bookingService.acceptCancel(body.get("userId"), user);

    }

    @PostMapping("/client/requestslot")
    public ResponseBody addScheduleSlot(HttpServletRequest request, @RequestBody BookingSlotsTableEntity body){

        try{

            return bookingService.requestBookingSlot(body, Long.parseLong(request.getAttribute("userId").toString()));

        }catch(Exception e){

            return ResponseBody.error(e.getMessage(), 999);

        }

    }

    @PostMapping("/client/getschedule")
    public ResponseBody getSchedule(@RequestBody Map<String, Long> body){

        return bookingService.getSchedule(body.get("userId"));

    }

    @PostMapping("/photographer/getschedule")
    public ResponseBody getSchedulePhotographer(HttpServletRequest request){

        return bookingService.getSchedule(Long.parseLong(request.getAttribute("userId").toString()));

    }

    @PostMapping("/photographer/saveschedule")
    public ResponseBody saveSchedule(HttpServletRequest request, @RequestBody Map<String, List<List<SchedulesTableEntity>>> body){


        return bookingService.addChangesToSchedule(body.get("data"), Long.parseLong(request.getAttribute("userId").toString()));

    }

    @PostMapping("/getbookingslots")
    public ResponseBody getBookingSlots(@RequestBody Map<String, Long> body){

        return bookingService.getBookingSlots(body.get("userId"));

    }


    @PostMapping("/client/getweekslots")
    public ResponseBody getWeekSlots(@RequestParam LocalDate date, @RequestParam long photographerId){

        return bookingService.getWeekSlots(photographerId, date);

    }

    @PostMapping("/client/adddetails")
    public ResponseBody addDetails(@RequestBody BookingSlotsTableEntity entity){

        return bookingService.addFinalDetails(entity);

    }

    @PostMapping("/photogprapher/acceptbooking")
    public ResponseBody acceptBooking(@RequestBody Map<String, Long> body){

        return  bookingService.acceptBooking(body.get("bookingId"));

    }

    @PostMapping("/photogprapher/rejectbooking")
    public ResponseBody rejectBooking(@RequestBody Map<String, Long> body){

        return bookingService.rejectBooking(body.get("bookingId"));

    }

}
