CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lsqlite3 -lxml2 -pthread
SOURCES = app_db.cpp build_index.cpp cdn_purge.cpp export_checkpoint.cpp format_stream.cpp load_config.cpp load_rendition.cpp rotate_policy.cpp rotate_stream.cpp server_main.cpp
TARGET  = cdn_purge

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
