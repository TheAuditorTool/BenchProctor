CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = compact_manifest.cpp format_index.cpp normalize_article.cpp normalize_threshold.cpp publish_schedule.cpp resolve_record.cpp server_main.cpp summarize_batch.cpp
TARGET  = publish_schedule

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
