CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = build_summary.cpp compact_fulfillment.cpp merge_threshold.cpp merge_window.cpp order_lookup.cpp resolve_profile.cpp server_main.cpp validate_fulfillment.cpp validate_window.cpp
TARGET  = order_lookup

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
