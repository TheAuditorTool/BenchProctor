CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lhiredis -lsqlite3 -pthread
SOURCES = annotate_connector.cpp annotate_report.cpp app_db.cpp compact_checkpoint.cpp httplib_impl.cpp merge_ledger.cpp resolve_header.cpp resolve_record.cpp retry_queue.cpp server_main.cpp
TARGET  = retry_queue

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
