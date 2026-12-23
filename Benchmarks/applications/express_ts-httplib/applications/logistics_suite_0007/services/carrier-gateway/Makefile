CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp carrier_dispatch.cpp fetch_summary.cpp load_digest.cpp prune_summary.cpp reconcile_record.cpp resolve_index.cpp resolve_waybill.cpp rotate_schedule.cpp server_main.cpp
TARGET  = carrier_dispatch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
