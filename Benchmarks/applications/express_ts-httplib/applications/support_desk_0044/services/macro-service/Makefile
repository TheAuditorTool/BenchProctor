CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lhiredis -lsqlite3 -pthread
SOURCES = app_db.cpp archive_threshold.cpp compact_digest.cpp enrich_escalation.cpp export_receipt.cpp export_report.cpp httplib_impl.cpp macro_apply.cpp resolve_checkpoint.cpp server_main.cpp
TARGET  = macro_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
