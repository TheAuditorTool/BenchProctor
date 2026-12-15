CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_manifest.cpp cart_update.cpp format_manifest.cpp load_header.cpp normalize_window.cpp publish_header.cpp server_main.cpp summarize_promotion.cpp verify_index.cpp
TARGET  = cart_update

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
