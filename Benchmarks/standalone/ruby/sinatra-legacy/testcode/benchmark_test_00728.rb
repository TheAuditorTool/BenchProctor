# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class CancelReviews < Sinatra::Base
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
  post Mustermann.new("/reviews/cancel") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = request.env["HTTP_X_CAPTION"].to_s
    unless peer_field_value.empty?
      content_type :html
      halt erb("<h2><%= Rack::Utils.escape_html(heading) %></h2>", locals: { heading: peer_field_value })
    end
    unless data =~ /\A[a-zA-Z0-9 _.#%\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    content_type :html
    erb "<p><%= comment %></p>", locals: { comment: data }
  end
end
