# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "nokogiri"

class EstimateContractsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_contracts
    user_input = request.query_parameters[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    piece = user_input.split(',')
    data = piece.join(' ')
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    query = Nokogiri::XML::XPathContext.new(directory)
    roles = query.evaluate("//user[@name='" + data.to_s + "']/role")
    render json: { roles: roles.map(&:text) }
  end
end
