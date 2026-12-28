CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_batch.cpp collect_manifest.cpp collect_threshold.cpp format_profile.cpp normalize_roster.cpp render_bundle.cpp rotate_index.cpp server_main.cpp statement_build.cpp
TARGET  = statement_build

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
