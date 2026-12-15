package com.nea.candid.repositories;

import com.nea.candid.data.dbEnties.PhotosTableEntity;
import com.nea.candid.data.dbEnties.UsersTableEntity;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Repository
public class UsersTableRepo {

    private final JdbcTemplate jdbcTemplate;

    public UsersTableRepo(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public UsersTableEntity getUserByUserName(String userName) {

        String sql = """
                select * 
                from userstable  
                where username = ?
                """;

        try {

            return jdbcTemplate.queryForObject(sql, (rs, rowNum) -> {

                return new UsersTableEntity(rs.getLong("userid"), rs.getString("username"), rs.getString("firstname"),
                        rs.getString("lastname"),
                        rs.getString("usertype"),
                        rs.getString("email"),
                        rs.getString("hashedpassword"),
                        rs.getDate("datejoined"),
                        rs.getString("phone")
                );

            }, userName);
        }
        catch (EmptyResultDataAccessException e) {

            return null;

        }

    }

    public UsersTableEntity getUserById(long userId) {

        String sql = """
                select * 
                from userstable  
                where userid = ?
                """;

        try {

            return jdbcTemplate.queryForObject(sql, (rs, rowNum) -> {

                return new UsersTableEntity(rs.getLong("userid"), rs.getString("username"), rs.getString("firstname"),
                        rs.getString("lastname"),
                        rs.getString("usertype"),
                        rs.getString("email"),
                        rs.getString("hashedpassword"),
                        rs.getDate("datejoined"),
                        rs.getString("phone")
                );

            }, userId);
        }
        catch (EmptyResultDataAccessException e) {

            return null;

        }

    }

    public List<Long> getPhotographerByDistanceBounds(double minLat, double minLon, double maxLat, double maxLon){

        String sql  = """
                select userid
                from userstable
                where usertype = 'photographer'
                and latitude between ? and ?
                and longitude between ? and ?
        """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            return rs.getLong("userid");

        }, minLat, maxLat, minLon, maxLon);

    }

    public List<UsersTableEntity> getAllPhotographer(){

        String sql = """
                select *
                from userstable
                where usertype = 'photographer'
                """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            return new UsersTableEntity(rs.getLong("userid"), rs.getString("username"), rs.getString("firstname"),
                    rs.getString("lastname"),
                    rs.getString("usertype"),
                    rs.getString("email"),
                    rs.getString("hashedpassword"),
                    rs.getDate("datejoined"),
                    rs.getString("phone")
            );

        });

    }



    public List<UsersTableEntity> getUsersById(List<Long> ids){

        if(ids==null || ids.isEmpty()){

            return null;

        }

        String idList = "" + ids.get(0);
        for(int i = 1; i < ids.size(); i++){

            idList += "," + ids.get(i);

        }

        String sql = """
                select *
                from userstable
                where userid in (
                """ + idList + """ 
                )
                """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            return new UsersTableEntity(
                    rs.getLong("userid"),
                    rs.getString("username"),
                    rs.getString("firstname"),
                    rs.getString("lastname"),
                    rs.getString("usertype"),
                    rs.getString("email"),
                    rs.getString("hashedpassword"),
                    rs.getDate("datejoined"),
                    rs.getString("phone")
            );


        });


    }


    public List<UsersTableEntity> getPhotographers(String category, float minPrice, float maxPrice, List<Long> validPhotographers) {

        StringBuilder sql = new StringBuilder("""
            SELECT *
            FROM userstable, catpricetable
            WHERE userstable.userid = catpricetable.userid
            AND userstable.usertype = 'photographer'
            AND catpricetable.category = ?
            """);

        List<Object> params = new ArrayList<>();
        params.add(category);

        if (minPrice != -1) {

            sql.append(" AND catpricetable.avprice >= ? ");

            params.add(minPrice);
        }

        if (maxPrice != -1) {

            sql.append(" AND catpricetable.avprice <= ? ");

            params.add(maxPrice);
        }

        if (!validPhotographers.isEmpty()) {

            sql.append(" AND userstable.userid IN (");

            sql.append(String.join(", ", Collections.nCopies(validPhotographers.size(), "?")));

            sql.append(") ");

            params.addAll(validPhotographers);
        }

        return jdbcTemplate.query(sql.toString(), (rs, rowNum) -> {

            return new UsersTableEntity(
                    rs.getLong("userid"),
                    rs.getString("username"),
                    rs.getString("firstname"),
                    rs.getString("lastname"),
                    rs.getString("usertype"),
                    rs.getString("email"),
                    rs.getString("hashedpassword"),
                    rs.getDate("datejoined"),
                    rs.getString("phone")
            );

        }, params.toArray());
    }



}

