CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp build_checkpoint.cpp build_policy.cpp enrich_caption.cpp load_stream.cpp metadata_index.cpp rotate_config.cpp server_main.cpp summarize_manifest.cpp
TARGET  = metadata_index

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
