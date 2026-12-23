CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = build_receipt.cpp carrier_dispatch.cpp enrich_threshold.cpp export_carrier.cpp reconcile_ledger.cpp reconcile_schedule.cpp rotate_record.cpp server_main.cpp
TARGET  = carrier_dispatch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
