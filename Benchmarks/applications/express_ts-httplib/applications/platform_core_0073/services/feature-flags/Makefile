CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lhiredis -lsqlite3 -pthread
SOURCES = app_db.cpp archive_schedule.cpp build_receipt.cpp compact_ledger.cpp export_schedule.cpp flag_evaluate.cpp format_checkpoint.cpp merge_secret.cpp server_main.cpp summarize_report.cpp
TARGET  = flag_evaluate

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
