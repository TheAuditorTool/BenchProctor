CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp audit_invoice.cpp collect_ledger.cpp compact_bundle.cpp compact_invoice.cpp fetch_snapshot.cpp httplib_impl.cpp merge_schedule.cpp payment_capture.cpp server_main.cpp
TARGET  = payment_capture

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
