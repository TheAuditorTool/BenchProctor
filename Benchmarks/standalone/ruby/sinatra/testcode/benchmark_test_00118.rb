# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "redcarpet"
require "stringio"

class ShowBalances < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post Mustermann.new("/balances/show") do
    user_input = request.body.read
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    caption = params[:caption].to_s
    unless caption.empty?
      content_type :html
      halt Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(caption)
    end
    processed = Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(data)
    page = StringIO.new
    page.write("<section class=\"bio\">", processed.to_s, "</section>")
    content_type :html
    page.string
  end
end
