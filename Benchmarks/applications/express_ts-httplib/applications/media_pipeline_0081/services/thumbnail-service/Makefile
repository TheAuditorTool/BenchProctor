CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = export_config.cpp fetch_digest.cpp merge_checkpoint.cpp normalize_record.cpp normalize_window.cpp server_main.cpp thumbnail_render.cpp validate_index.cpp validate_record.cpp
TARGET  = thumbnail_render

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
