# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "nokogiri"

class ApproveListingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_listings
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    tile_page = []
    user_input.to_s.split(',', -1).each { |memo_record| tile_page << memo_record.strip }
    data = tile_page.join(',')
    doc = Nokogiri::XML(data) { |config| config.nonet.nodtdload }
    if doc.internal_subset
      render json: { error: "document type declarations are refused" }, status: 400
      return
    end
    render json: { name: doc.at_xpath("//name")&.text }
  end
end
