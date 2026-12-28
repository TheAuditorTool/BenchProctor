# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class SubmitPrescriptionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_prescriptions
    user_input = request.headers["Origin"].to_s
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    peer_field_value = (request.query_parameters[:tag] || "general").to_s
    slot_field = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.%~\-]+\z/ }
    end.new(value: peer_field_value.to_s)
    unless slot_field.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_tag] = peer_field_value
    extent_field = Float(data, exception: false).to_s
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    accounts = directory.xpath("//user[@id='" + extent_field + "']")
    render json: { found: accounts.length }
  end
end
