package KLU.Taskhub_backend.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import KLU.Taskhub_backend.model.Menus;

@Repository
public interface MenuRepository extends JpaRepository<Menus, Long> {

    @Query(value = "SELECT m.* FROM menu m JOIN roles_mapping rm ON m.id = rm.mid WHERE rm.role = :role", nativeQuery = true)
    List<Menus> findByRole(@Param("role") int role);
}
