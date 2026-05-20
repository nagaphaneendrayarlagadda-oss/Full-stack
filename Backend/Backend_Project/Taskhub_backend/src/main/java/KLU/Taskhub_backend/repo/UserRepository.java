package KLU.Taskhub_backend.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import KLU.Taskhub_backend.model.Users;

@Repository
public interface UserRepository extends JpaRepository<Users, Long> {

    // ✅ Check if email exists
    @Query("SELECT U.id FROM Users U WHERE U.email = :email")
    Long checkByEmail(@Param("email") String email);

    // ✅ Validate login credentials
    @Query("SELECT U.role FROM Users U WHERE U.email = :email AND U.password = :password")
    Integer validateCredentials(
            @Param("email") String email,
            @Param("password") String password
    );

    // ✅ Get full name by email
    @Query("SELECT U.fullname FROM Users U WHERE U.email = :email")
    String findFullNameByEmail(@Param("email") String email);

    // ✅ Find complete user by email
    Users findByEmail(String email);

    // ✅ Get user profile with role details
    @Query("SELECT U, R FROM Users U LEFT JOIN Roles R ON U.role = R.role WHERE U.email = :email")
    Object getProfile(@Param("email") String email);
}