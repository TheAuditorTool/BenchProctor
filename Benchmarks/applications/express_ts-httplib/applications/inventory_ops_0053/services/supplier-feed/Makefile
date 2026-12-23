CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lcurl -lpq -pthread
SOURCES = archive_policy.cpp archive_schedule.cpp audit_header.cpp compact_reservation.cpp resolve_window.cpp server_main.cpp supplier_feed.cpp verify_record.cpp verify_stock.cpp
TARGET  = supplier_feed

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
