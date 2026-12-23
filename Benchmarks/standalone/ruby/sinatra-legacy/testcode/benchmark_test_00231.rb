# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "redcarpet"
require "stringio"

class CloseEnrollments < Sinatra::Base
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
  post "/" do
    user_input = request.body.read
    data = user_input.gsub("\u0000", "")
    peer_field_value = params[:heading].to_s
    unless peer_field_value.empty?
      peer_processed = Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(peer_field_value)
      content_type :html
      halt peer_processed
    end
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    page = StringIO.new
    page.write("<section class=\"bio\">", data.to_s, "</section>")
    content_type :html
    page.string
  end
end
