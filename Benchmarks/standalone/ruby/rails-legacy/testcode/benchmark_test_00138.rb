# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class PinMenusController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_menus
    user_input = request.headers["X-Forwarded-For"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data, = user_input.to_s.partition("\0")
    topic = Float(data, exception: false).to_s
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    query = Nokogiri::XML::XPathContext.new(directory)
    roles = query.evaluate("//user[@name='" + topic.to_s + "']/role")
    render json: { roles: roles.map(&:text) }
  end
end
