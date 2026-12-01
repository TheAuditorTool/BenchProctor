CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp audit_shipment.cpp carrier_dispatch.cpp export_digest.cpp export_window.cpp httplib_impl.cpp load_batch.cpp prune_bundle.cpp rotate_waybill.cpp server_main.cpp
TARGET  = carrier_dispatch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
