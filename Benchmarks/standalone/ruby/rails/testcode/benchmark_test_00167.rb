# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "rexml/document"

class EstimateBranchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_branches
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    notice = user_input.split(',')
    data = notice.join(' ')
    peer_field_value = (request.query_parameters[:ratio] || "0.5").to_s
    excerpt_page = Float(peer_field_value, exception: false).to_s
    sample = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.%~\-]+\z/ }
    end.new(value: data.to_s)
    unless sample.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + data.to_s + "']")
    render json: { ratio: excerpt_page, found: !account.nil? }
  end
end
