# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "rexml/document"

class ReopenEnrollments < Sinatra::Base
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
  post Mustermann.new("/enrollments/reopen") do
    user_input = params[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "%s" % user_input
    doc = REXML::Document.new(data.to_s)
    content_type :json
    JSON.generate({ name: REXML::XPath.first(doc, "//name")&.text })
  end
end
