# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class PinPackages < Sinatra::Base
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
  post "/packages/pin" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    peer_field_value = (request.env["HTTP_X_EXPANDED"] || "no").to_s
    chunk = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    topic_card = %w[true 1 yes on].include?(user_input.to_s.downcase) ? "true" : "false"
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    query = Nokogiri::XML::XPathContext.new(directory)
    roles = query.evaluate("//user[@name='" + topic_card.to_s + "']/role")
    content_type :json
    JSON.generate({ expanded: chunk, roles: roles.map(&:text) })
  end
end
