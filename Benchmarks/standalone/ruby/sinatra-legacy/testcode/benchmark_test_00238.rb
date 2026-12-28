# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sanitize"
require "cgi"

class NotifyLeases < Sinatra::Base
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
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    note_column = ->(chunk) { chunk.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = note_column.call(user_input)
    peer_field_value = params[:title].to_s
    unless peer_field_value.empty?
      peer_processed = Sanitize.fragment(peer_field_value, Sanitize::Config::BASIC)
      content_type :html
      halt peer_processed
    end
    processed = CGI.escapeHTML(data)
    content_type :html
    erb "<p><%= comment %></p>", locals: { comment: processed }
  end
end
