CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp enrich_macro.cpp fetch_summary.cpp server_main.cpp sla_check.cpp summarize_escalation.cpp summarize_receipt.cpp validate_threshold.cpp verify_config.cpp
TARGET  = sla_check

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
