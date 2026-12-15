CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lcurl -lpq -pthread
SOURCES = archive_bundle.cpp archive_rendition.cpp build_asset.cpp load_batch.cpp resolve_batch.cpp rotate_stream.cpp server_main.cpp summarize_threshold.cpp watermark_apply.cpp
TARGET  = watermark_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
