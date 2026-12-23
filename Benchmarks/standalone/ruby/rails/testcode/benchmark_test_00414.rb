# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class ShowReservationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_reservations
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    passage = lambda do |snapshot_item|
      snapshot_item.to_s.strip
    end
    data = passage.call(user_input)
    doc = Nokogiri::XML(data) { |config| config.dtdload.noent.nonet }
    render json: { name: doc.at_xpath("//name")&.text }
  end
end
