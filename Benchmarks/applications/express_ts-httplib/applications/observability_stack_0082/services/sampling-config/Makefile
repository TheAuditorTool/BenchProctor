CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = annotate_policy.cpp archive_bundle.cpp build_header.cpp build_trace.cpp fetch_manifest.cpp rotate_summary.cpp sample_config.cpp server_main.cpp
TARGET  = sample_config

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
