# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "stringio"
require "erb"

class ActivateClinics < Sinatra::Base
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
  post Mustermann.new("/clinics/activate") do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    extent = []
    user_input.to_s.split(',', -1).each { |sentence_part| extent << sentence_part.strip }
    data = extent.join(',')
    page = StringIO.new
    page.write("<section class=\"bio\">", ERB::Util.html_escape(data.to_s), "</section>")
    content_type :html
    page.string
  end
end
