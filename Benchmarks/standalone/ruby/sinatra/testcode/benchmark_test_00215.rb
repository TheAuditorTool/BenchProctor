# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "stringio"

class ReserveContacts < Sinatra::Base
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
  post Mustermann.new("/contacts/reserve") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    listing = user_input.split(',')
    data = listing.join(' ')
    peer_field_value = request.env["HTTP_X_CAPTION"].to_s
    unless peer_field_value.empty?
      content_type :html
      halt erb("<h2><%= Rack::Utils.escape_html(heading) %></h2>", locals: { heading: peer_field_value })
    end
    page = StringIO.new
    page.write("<section class=\"bio\">", data.to_s, "</section>")
    content_type :html
    page.string
  end
end
