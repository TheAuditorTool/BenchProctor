CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_ledger.cpp fetch_summary.cpp load_connector.cpp normalize_report.cpp render_schedule.cpp resolve_window.cpp server_main.cpp signature_verify.cpp summarize_connector.cpp
TARGET  = signature_verify

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
