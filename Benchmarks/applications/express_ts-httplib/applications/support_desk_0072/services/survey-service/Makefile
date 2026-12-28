CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp collect_receipt.cpp compact_batch.cpp compact_receipt.cpp enrich_manifest.cpp render_report.cpp render_summary.cpp server_main.cpp survey_send.cpp
TARGET  = survey_send

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
