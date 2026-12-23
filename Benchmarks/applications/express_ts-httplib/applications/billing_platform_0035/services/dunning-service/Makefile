CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_digest.cpp annotate_report.cpp annotate_roster.cpp build_charge.cpp dunning_notice.cpp fetch_window.cpp rotate_header.cpp rotate_roster.cpp server_main.cpp
TARGET  = dunning_notice

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
