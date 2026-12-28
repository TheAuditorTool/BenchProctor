CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lxml2 -pthread
SOURCES = annotate_summary.cpp build_window.cpp editorial_review.cpp export_summary.cpp render_taxonomy.cpp resolve_article.cpp rotate_threshold.cpp server_main.cpp
TARGET  = editorial_review

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
