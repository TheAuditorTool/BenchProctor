CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_summary.cpp build_bundle.cpp decision_record.cpp enrich_case.cpp fetch_header.cpp load_schedule.cpp rotate_ledger.cpp server_main.cpp
TARGET  = decision_record

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
