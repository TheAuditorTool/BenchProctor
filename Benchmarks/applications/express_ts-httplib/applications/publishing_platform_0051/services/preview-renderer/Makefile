CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_batch.cpp archive_roster.cpp compact_threshold.cpp export_schedule.cpp merge_ledger.cpp normalize_checkpoint.cpp preview_render.cpp server_main.cpp summarize_batch.cpp
TARGET  = preview_render

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
