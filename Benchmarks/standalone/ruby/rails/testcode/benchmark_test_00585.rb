# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class ShowPeriodsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_periods
    user_input = request.headers["X-Forwarded-For"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    sentence = ->(fragment_leaf) { fragment_leaf.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = sentence.call(user_input)
    peer_field_value = (request.headers["X-Compact"] || "yes").to_s
    phrase = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    panel = Float(data, exception: false).to_s
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    query = Nokogiri::XML::XPathContext.new(directory)
    roles = query.evaluate("//user[@name='" + panel.to_s + "']/role")
    render json: { compact: phrase, roles: roles.map(&:text) }
  end
end
