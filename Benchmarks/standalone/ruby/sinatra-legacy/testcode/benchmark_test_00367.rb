# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sanitize"
require "redcarpet"

class ConfirmLots < Sinatra::Base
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
  post Mustermann.new("/lots/confirm") do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = request.env["HTTP_X_TITLE"].to_s
    unless peer_field_value.empty?
      peer_processed = Sanitize.fragment(peer_field_value, Sanitize::Config::BASIC)
      content_type :html
      halt peer_processed
    end
    processed = Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(data)
    content_type :html
    "<div>" + processed + "</div>"
  end
end
