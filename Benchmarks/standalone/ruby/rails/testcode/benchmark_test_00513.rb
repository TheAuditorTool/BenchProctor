# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class LockLocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_locations
    user_input = request.body.read
    sentence_panel = []
    user_input.to_s.split(',', -1).each { |quote| sentence_panel << quote.strip }
    data = sentence_panel.join(',')
    peer_field_value = (request.query_parameters[:ratio] || "0.5").to_s
    panel = Float(peer_field_value, exception: false).to_s
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    accounts = directory.xpath("//user[@id='" + data + "']")
    render json: { ratio: panel, found: accounts.length }
  end
end
