CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = annotate_checkpoint.cpp annotate_profile.cpp archive_summary.cpp collect_schedule.cpp fetch_screening.cpp fetch_window.cpp server_main.cpp summarize_screening.cpp watchlist_sync.cpp
TARGET  = watchlist_sync

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
