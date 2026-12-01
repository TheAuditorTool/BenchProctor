CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lpq -lsqlite3 -pthread
SOURCES = app_db.cpp audit_reservation.cpp httplib_impl.cpp merge_bundle.cpp publish_record.cpp publish_supplier.cpp reconcile_ledger.cpp rotate_bundle.cpp server_main.cpp supplier_feed.cpp validate_window.cpp
TARGET  = supplier_feed

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
