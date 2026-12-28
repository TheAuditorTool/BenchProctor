# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class MergeCarriersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_carriers
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    sentence = ->(entry_page) { entry_page.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = sentence.call(user_input)
    reader = Nokogiri::XML::Reader(data) { |config| config.dtdload.noent }
    values = reader.map { |node| node.value if node.value? }.compact
    render json: { values: values }
  end
end
