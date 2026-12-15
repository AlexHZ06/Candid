package com.nea.candid.data.dataObjects;

public class SlotRequestObject {

    private Integer slotid;
    private Integer startslot;
    private Integer endslot;
    private Integer clientid;
    private String photographerid;
    private String status;
    private String dateofshoot;

    public SlotRequestObject(Integer slotid, Integer startslot, Integer endslot, Integer clientid, String photographerid, String status, String dateofshoot) {
        this.slotid = slotid;
        this.startslot = startslot;
        this.endslot = endslot;
        this.clientid = clientid;
        this.photographerid = photographerid;
        this.status = status;
        this.dateofshoot = dateofshoot;
    }

    public Integer getSlotid() {
        return slotid;
    }

    public Integer getStartslot() {
        return startslot;
    }

    public Integer getEndslot() {
        return endslot;
    }

    public Integer getClientid() {
        return clientid;
    }

    public String getPhotographerid() {
        return photographerid;
    }

    public String getStatus() {
        return status;
    }

    public String getDateofshoot() {
        return dateofshoot;
    }
}
