# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "nokogiri"

class CreateWorkordersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def create_workorders
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    detail = []
    user_input.to_s.split(',', -1).each { |page_sheet| detail << page_sheet.strip }
    data = detail.join(',')
    doc = Nokogiri::XML(data) { |config| config.dtdload.noent.nonet }
    render json: { name: doc.at_xpath("//name")&.text }
  end
end
