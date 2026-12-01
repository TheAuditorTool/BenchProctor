CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp archive_manifest.cpp collect_roster.cpp collect_supplier.cpp enrich_header.cpp fetch_stock.cpp format_digest.cpp httplib_impl.cpp reservation_hold.cpp server_main.cpp
TARGET  = reservation_hold

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
