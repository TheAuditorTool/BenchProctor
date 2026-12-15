# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "net/ldap"

class HoldItinerariesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_itineraries
    user_input = request.headers["X-Custom-Header"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    page_number = (request.query_parameters[:page] || "1").to_s
    page_validator = Class.new do
      include ActiveModel::Validations
      attr_accessor :value
      validates :value, format: { with: /\A[0-9]{1,4}\z/ }
    end.new
    page_validator.value = page_number.to_s
    unless page_validator.valid?
      render json: { error: "invalid page" }, status: 400
      return
    end
    _ldap_url = URI(ENV.fetch("LDAP_URL", "ldap://directory:1389"))
    ldap = Net::LDAP.new(host: _ldap_url.host, port: _ldap_url.port)
    ldap.search(base: "dc=example,dc=com", filter: "(cn=" + data.to_s + ")")
    render json: { status: "ok", page: page_number.to_i }
  end
end
