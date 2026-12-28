CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lrabbitmq -pthread
SOURCES = archive_bundle.cpp build_bundle.cpp compact_batch.cpp format_policy.cpp reconcile_reservation.cpp server_main.cpp verify_ledger.cpp warehouse_sync.cpp
TARGET  = warehouse_sync

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
