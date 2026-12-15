CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = annotate_config.cpp annotate_ledger.cpp app_db.cpp audit_index.cpp build_promotion.cpp format_schedule.cpp price_quote.cpp prune_window.cpp server_main.cpp summarize_threshold.cpp
TARGET  = price_quote

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
