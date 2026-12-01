CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp audit_bundle.cpp build_index.cpp build_shipment.cpp fetch_summary.cpp httplib_impl.cpp rate_shop.cpp reconcile_batch.cpp rotate_label.cpp server_main.cpp validate_schedule.cpp
TARGET  = rate_shop

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
