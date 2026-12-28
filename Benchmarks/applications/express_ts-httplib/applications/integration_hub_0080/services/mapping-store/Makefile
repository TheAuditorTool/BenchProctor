CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = archive_snapshot.cpp fetch_snapshot.cpp field_mapping.cpp normalize_record.cpp normalize_summary.cpp resolve_threshold.cpp server_main.cpp summarize_profile.cpp
TARGET  = field_mapping

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
