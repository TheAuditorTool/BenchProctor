# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "cgi"
require "stringio"

class ExtendLoans < Sinatra::Base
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
  post "/*id" do
    user_input = params[:id].to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    processed = CGI.escapeHTML(data)
    page = StringIO.new
    page.write("<section class=\"bio\">", processed.to_s, "</section>")
    content_type :html
    page.string
  end
end
