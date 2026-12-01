CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp archive_ledger.cpp collect_supplier.cpp enrich_header.cpp httplib_impl.cpp merge_report.cpp reconcile_receipt.cpp reservation_hold.cpp rotate_policy.cpp server_main.cpp
TARGET  = reservation_hold

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
