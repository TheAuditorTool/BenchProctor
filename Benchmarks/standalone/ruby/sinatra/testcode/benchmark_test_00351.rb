# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "stringio"

class RestoreContracts < Sinatra::Base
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
    user_input = params[:field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    peer_field_value = params[:title].to_s
    unless peer_field_value.empty?
      content_type :html
      halt erb("<h2><%= Rack::Utils.escape_html(heading) %></h2>", locals: { heading: peer_field_value })
    end
    unless user_input =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    page = StringIO.new
    page.write("<section class=\"bio\">", user_input.to_s, "</section>")
    content_type :html
    page.string
  end
end
