# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "nokogiri"

class ReviewBids < Sinatra::Base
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
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = JSON.parse(user_input)["value"] rescue ""
    peer_field_value = (request.env["HTTP_X_VERBOSE"] || "no").to_s
    piece_stack = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    notice_stack = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    query = Nokogiri::XML::XPathContext.new(directory)
    roles = query.evaluate("//user[@name='" + notice_stack.to_s + "']/role")
    content_type :json
    JSON.generate({ verbose: piece_stack, roles: roles.map(&:text) })
  end
end
