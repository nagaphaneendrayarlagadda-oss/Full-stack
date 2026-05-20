package KLU.Taskhub_backend.model;

import java.io.Serializable;
import java.util.Objects;

public class RolesMapping implements Serializable {

    private static final long serialVersionUID = 1L;

    private long role;
    private long mid;

    public RolesMapping() {}

    public RolesMapping(long role, long mid) {
        this.role = role;
        this.mid = mid;
    }

    public long getRole() {
        return role;
    }

    public void setRole(long role) {
        this.role = role;
    }

    public long getMid() {
        return mid;
    }

    public void setMid(long mid) {
        this.mid = mid;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof RolesMapping)) return false;
        RolesMapping that = (RolesMapping) o;
        return role == that.role && mid == that.mid;
    }

    @Override
    public int hashCode() {
        return Objects.hash(role, mid);
    }
}