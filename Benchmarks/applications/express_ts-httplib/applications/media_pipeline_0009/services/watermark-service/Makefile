CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = audit_threshold.cpp build_rendition.cpp build_summary.cpp compact_window.cpp format_stream.cpp render_rendition.cpp resolve_header.cpp server_main.cpp watermark_apply.cpp
TARGET  = watermark_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
