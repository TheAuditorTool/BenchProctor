CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lsqlite3 -lxml2 -pthread
SOURCES = app_db.cpp archive_receipt.cpp collect_batch.cpp fetch_ledger.cpp merge_report.cpp merge_schedule.cpp metric_ingest.cpp reconcile_receipt.cpp server_main.cpp summarize_metric.cpp
TARGET  = metric_ingest

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
