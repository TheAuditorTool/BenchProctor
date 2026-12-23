# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "cgi"

class PrioritizeLocations < Sinatra::Base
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
    tokens = user_input.split(',')
    data = tokens.join(' ')
    peer_field_value = params[:title].to_s
    unless peer_field_value.empty?
      peer_processed = CGI.escapeHTML(peer_field_value)
      content_type :html
      halt peer_processed
    end
    processed = CGI.escapeHTML(data)
    content_type :html
    erb "<p><%= comment %></p>", locals: { comment: processed }
  end
end
